# Inventory Management System API Documentation

## Base URL

```
http://localhost:5000/api
```

---

# Authentication

Authentication is JWT-based.

Protected endpoints require a valid JWT token.

```
Authorization: Bearer <token>
```

---

# Auth APIs

## Register User

**POST** `/auth/register`

### Request Body

```json
{
  "name": "Admin",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

### Response

```json
{
  "success": true,
  "message": "User registered",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin",
      "email": "admin@gmail.com",
      "role": "admin"
    },
    "token": "JWT_TOKEN"
  }
}
```

---

## Login

**POST** `/auth/login`

### Request

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin",
      "email": "admin@gmail.com",
      "role": "admin"
    },
    "token": "JWT_TOKEN"
  }
}
```

---

## Current User

**GET** `/auth/me`

Returns the currently logged-in user.

---

## Logout

**POST** `/auth/logout`

Logs out the authenticated user.

---

# Product APIs

## Get All Products

**GET** `/products`

Returns all products.

---

## Get Product By Id

**GET** `/products/:id`

Returns a single product.

---

## Create Product

**POST** `/products`

### Request

```json
{
  "sku": "LAP-DELL-001",
  "name": "Dell Latitude",
  "description": "Business Laptop",
  "category": "Electronics",
  "price": 70000,
  "current_stock": 50,
  "reorder_level": 10
}
```

---

## Update Product

**PUT** `/products/:id`

Updates product information.

---

## Delete Product

**DELETE** `/products/:id`

Deletes a product.

---

# Order APIs

## Get All Orders

**GET** `/orders`

Returns all orders.

---

## Get Order By Id

**GET** `/orders/:id`

Returns complete order details.

---

## Create Order

**POST** `/orders`

### Request

```json
{
  "customerName": "Rohit",
  "customerEmail": "rohit@gmail.com",
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "unitPrice": 70000
    }
  ]
}
```

### Business Logic

* Checks product availability.
* Prevents negative stock.
* Creates order.
* Creates order items.
* Updates product stock.
* Records stock movement.
* Executes all operations inside a database transaction.

---

## Cancel Order

**PATCH** `/orders/:id/cancel`

### Business Logic

* Updates order status to `cancelled`.
* Restores product stock.
* Creates `ORDER_CANCELLED` stock movement.

---

# Stock APIs

## Get Stock Movements

**GET** `/stock/movements`

Returns complete stock history.

---

## Manual Stock Adjustment

**POST** `/stock/adjust`

### Request

```json
{
  "productId": 1,
  "movementType": "ADJUSTMENT",
  "quantity": 20,
  "notes": "Manual stock update"
}
```

### Business Logic

* Updates stock quantity.
* Records stock movement.
* Uses database transaction.

---

# Dashboard API

## Dashboard Summary

**GET** `/dashboard`

Returns:

* Total Products
* Total Orders
* Low Stock Products
* Inventory Value
* Recent Stock Movements

---

# Error Response

```json
{
  "success": false,
  "message": "Validation failed"
}
```

---

# HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Resource Created      |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Resource Not Found    |
| 409  | Conflict              |
| 500  | Internal Server Error |

---

# Project Features

* JWT Authentication
* Role-Based Authorization
* Product Management
* Order Management
* Inventory Management
* Automatic Stock Updates
* Stock Movement History
* Manual Stock Adjustment
* MySQL Transactions
* Layered Architecture (Routes → Controllers → Services → Repositories)
* MySQL Database
* RESTful APIs
