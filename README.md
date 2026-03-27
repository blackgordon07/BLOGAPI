# Blog API (NestJS)

A simple backend blog API built with NestJS, MongoDB, and JWT authentication.

## 🚀 Features

* User registration & login
* JWT authentication
* Admin-only authorization
* Create, update, delete posts (Admin only)
* Public read access to posts

## 🛠️ Tech Stack

* NestJS
* TypeScript
* MongoDB (Mongoose)
* JWT (Authentication)

## 📦 Installation

```bash
git clone https://github.com/your-username/blog-api.git
cd blog-api
npm install
```

## ▶️ Run the app

```bash
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

---

## 🔐 Authentication

### Login

```http
POST /auth/login
```

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

Returns:

```json
{
  "access_token": "your_jwt_token"
}
```

---

## 📝 Posts

### Get all posts (Public)

```http
GET /posts
```

---

### Create post (Admin only)

```http
POST /posts
Authorization: Bearer <token>
```

---

### Update post (Admin only)

```http
PATCH /posts/:id
Authorization: Bearer <token>
```

---

### Delete post (Admin only)

```http
DELETE /posts/:id
Authorization: Bearer <token>
```

---

## ⚠️ Access Control

* Public → Read posts
* Admin → Create, Update, Delete

---

## 📌 Notes

* JWT required for protected routes
* Only users with `isAdmin = true` can modify posts

---

## 👨‍💻 Author

Gordon Adanyi
