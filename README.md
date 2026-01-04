# 🛒 Mini E-Commerce App

A clean and responsive mini e-commerce application built using **React + Vite**.  
The app supports product browsing, filtering, sorting, cart management, and accurate stock handling.

---

## 🚀 Features

- Product listing fetched from a public API
- Search, filter, and sort products by category and price
- Add/remove items from cart
- Increase or decrease quantity directly from the cart
- Real-time stock management (prevents over-selling)
- Restores original stock when an item is removed from cart
- Cart persistence using `localStorage`
- Fully responsive layout

---

## 🧠 Key Learnings / Highlights

- Proper React state management using `useState`, `useEffect`, `useMemo`, and `useCallback`
- Separation of concerns (Products, Cart, Filters)
- Stock-safe cart logic (single source of truth)
- Debounced search for better performance
- Clean and reusable component design

---

## 🛠️ Tech Stack

- **React**
- **Vite**
- **JavaScript (ES6+)**
- **CSS (Custom styling)**
- **DummyJSON API**

---

## 📦 Installation & Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/<repo-name>.git

# Navigate to project directory
cd <repo-name>

# Install dependencies
npm install

# Start development server
npm run dev
