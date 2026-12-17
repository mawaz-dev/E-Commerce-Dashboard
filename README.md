# 🛍️ Zarmens E-Commerce Dashboard

A full-stack e-commerce product management dashboard built with the **MERN stack** (MongoDB, Express.js, React, Node.js). Users can sign up, log in securely with JWT, and manage their own product listings through a clean React interface backed by a REST API.

> 🚧 **Status:** Initial commit – core features are working, more are planned (see [Roadmap](#-roadmap)).

---

## ✨ Features

- 🔐 **User Authentication** – Register and log in; passwords are never returned in API responses
- 🪪 **JWT-Protected API** – Tokens expire after 2 hours and are required for all product/profile routes
- 🛒 **Product Management** – Add, view, update, and delete products
- 👤 **Per-User Products** – Each product is linked to the user who created it; users manage their own listings
- 🔍 **Search** – Find products by name or category from the home page
- 🙋 **Profile Page** – View your account details
- 🚧 **Protected Routes** – Private pages redirect to login when no session exists
- 💾 **Session Persistence** – User and token stored in `localStorage`

## 🧰 Tech Stack

| Layer      | Technology                                  |
|------------|---------------------------------------------|
| Frontend   | React 19, React Router 7, Create React App  |
| Backend    | Node.js, Express 5                          |
| Database   | MongoDB with Mongoose                       |
| Auth       | JSON Web Tokens (`jsonwebtoken`), CORS      |

## 📁 Project Structure

```
E-CommWeb/
├── BackEnd/
│   ├── DB/
│   │   ├── config.js        # MongoDB connection
│   │   ├── users.js         # User model
│   │   └── products.js      # Product model
│   ├── index.js             # Express server & API routes
│   └── package.json
├── front-end/
│   ├── public/
│   └── src/
│       ├── components/      # Nav, Login, Signup, Product list, Add/Update/Delete, Profile, Footer, PrivateComponent
│       ├── App.js           # Routes
│       └── index.js
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint              | Auth | Description                          |
|--------|-----------------------|:----:|--------------------------------------|
| POST   | `/register`           |  ❌  | Create account, returns user + token |
| POST   | `/login`              |  ❌  | Log in, returns user + token         |
| POST   | `/add-product`        |  ✅  | Add a new product                    |
| GET    | `/list`               |  ✅  | Get all products                     |
| GET    | `/userlist/:userid`   |  ✅  | Get products added by a user         |
| GET    | `/update/:_id`        |  ✅  | Get one product (to prefill form)    |
| PUT    | `/update/:_id`        |  ✅  | Update a product                     |
| DELETE | `/productDel/:_id`    |  ✅  | Delete a product                     |
| GET    | `/search/:key`        |  ✅  | Search by product name or category   |
| GET    | `/profile/:_id`       |  ✅  | Get user profile                     |

Protected routes expect an `authorization` header in the form `<scheme> <token>` (the frontend sends `e-com <token>`).

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally on the default port `27017`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sarmadumer/E-CommWeb.git
cd E-CommWeb

# 2. Start the backend (runs on http://localhost:5000)
cd BackEnd
npm install
node index.js          # or: npx nodemon index.js

# 3. In a new terminal, start the frontend (runs on http://localhost:3000)
cd front-end
npm install
npm start
```

The backend connects to `mongodb://localhost:27017/E-comm` by default (see `BackEnd/DB/config.js`).

## 🗺️ Roadmap

- [ ] Hash passwords (bcrypt) and move the JWT secret / DB URL to environment variables
- [ ] Restrict update/delete to the product's owner on the server
- [ ] Role-based access (Admin / User)
- [ ] Pagination and advanced filters
- [ ] Product image uploads
- [ ] Order handling and payment integration
- [ ] Admin analytics dashboard
- [ ] Email notifications

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Sarmad Umer** – [@sarmadumer](https://github.com/sarmadumer)

## Inventory analytics web extension

The [inventory analytics tool](extensions/inventory) provides an offline HTML/CSS/JavaScript dashboard for inventory counts, stock value, out-of-stock products and inclusive reorder-threshold flags. Search by SKU/name/category or import a bounded JSON array with fields `sku`, `name`, `category`, `stock`, `reorder`, `price` (whole nominal PKR). Example records are fictional; no backend, account or payment connection is required.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory extensions/inventory
node --test extensions/inventory/inventory.test.mjs
```

Open http://127.0.0.1:8000. A screenshot is generated by the browser workflow. The extension preserves the original MERN archive; it is separately runnable and does not claim access to live stores.

The browser smoke test exercises the running interface and captures a genuine PNG. In GitHub Actions, open the successful workflow run and download the `browser-screenshot` artifact. Reproduce with:

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
python extensions/inventory/browser_smoke.py
```

![Actual running inventory dashboard with calculated stock and reorder metrics](extensions/inventory/screenshot.png)
