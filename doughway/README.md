# 🍪 Doughway Bakery — Full Stack Website

A full-stack bakery website built with **React + Vite** (frontend) and **Express.js** (backend).

## Tech Stack

| Layer    | Tech               |
|----------|--------------------|
| Frontend | React 18 + Vite    |
| Styling  | Plain CSS (no framework) |
| Fonts    | Fraunces + Inter (Google Fonts) |
| Backend  | Express.js         |
| API      | REST (JSON)        |

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run in development (frontend + backend together)
```bash
npm run dev
```
- Frontend → http://localhost:5173  
- Backend API → http://localhost:4000

### 3. Build for production
```bash
npm run build
npm start        # serves built frontend + API on port 4000
```

---

## Project Structure

```
doughway/
├── public/
│   └── images/
│       └── hero.png          ← Hero image
├── src/
│   ├── components/
│   │   ├── CartContext.jsx   ← Global cart state
│   │   ├── CartDrawer.jsx    ← Slide-out cart
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── QuickBrowse.jsx   ← Category tabs
│   │   ├── Specials.jsx      ← Product grid
│   │   ├── Bestsellers.jsx
│   │   ├── Craft.jsx
│   │   ├── Instagram.jsx
│   │   └── Footer.jsx        ← Includes contact form
│   ├── data/
│   │   └── products.js       ← All product data
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── server/
│   └── index.js              ← Express API server
├── index.html
├── vite.config.js
└── package.json
```

---

## API Endpoints

| Method | Endpoint                        | Description               |
|--------|---------------------------------|---------------------------|
| GET    | `/api/products`                 | All products              |
| GET    | `/api/products?category=Breads` | Filter by category        |
| GET    | `/api/products/:id`             | Single product            |
| GET    | `/api/cart/:sessionId`          | Get cart                  |
| POST   | `/api/cart/:sessionId`          | Add item to cart          |
| DELETE | `/api/cart/:sessionId/:id`      | Remove item from cart     |
| POST   | `/api/contact`                  | Submit contact form       |

---

## Features

- ✅ Full hero image (your uploaded design)
- ✅ Quick Browse category tabs — filter products live
- ✅ Add to cart with animated feedback
- ✅ Slide-out cart drawer with quantity controls
- ✅ Bestsellers with 50% OFF badges
- ✅ Scroll reveal animations
- ✅ Contact form wired to backend
- ✅ REST API backend
- ✅ Fraunces + Inter typography throughout
