```markdown
# 🛒 Nexora — Mock E-Commerce Cart (Vibe Commerce Assignment)

## 📌 Overview
This project is a **full-stack mock e-commerce cart** built as part of the **Vibe Commerce Internship Assignment**.  
It demonstrates full-stack integration between frontend and backend — covering product listing, cart management, and a mock checkout flow (no real payment processing).

---

## ⚙️ Tech Stack

**Frontend:**
- React (Vite)
- ShadCN/UI for modern, accessible components
- TailwindCSS for styling

**Backend:**
- Node.js + Express
- MongoDB with Mongoose ODM

**Other Tools:**
- Axios for API communication
- Render (for backend deployment, optional)

---

## 🚀 Features

### 🖥️ Frontend
- **Products Grid:** Displays mock products fetched from the backend.
- **Cart Management:** Add, update quantity, and remove items.
- **Checkout Flow:** Fill user details and generate a **mock receipt modal**.
- **Responsive UI:** Fully functional on desktop and mobile devices.

### ⚙️ Backend API Routes

| Method | Endpoint | Description |
|---------|-----------|-------------|
| **GET** | `/api/products` | Returns 5–10 mock products (id, name, price). |
| **POST** | `/api/cart` | Adds a product to cart `{ productId, qty }`. |
| **DELETE** | `/api/cart/:id` | Removes an item from cart. |
| **GET** | `/api/cart` | Fetches all cart items with subtotal & total. |
| **POST** | `/api/checkout` | Accepts `{ cartItems }` → returns mock receipt (total, timestamp). |

---

## 🧩 Bonus Implementations
✅ Database persistence using MongoDB  
✅ Error handling and validation  
✅ Structured RESTful API design  
✅ Clean, responsive UI using ShadCN + Tailwind  

---

## 📂 Folder Structure

```

NexoraNkca122/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── App.jsx
│   └── vite.config.js
│
└── README.md

````

---

## ⚡ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Nkca122/NexoraNkca122.git
cd NexoraNkca122
````

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Run backend:

```bash
npm start
```

### 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

### 4️⃣ Access App

Frontend: [http://localhost:5173](http://localhost:5173)
Backend API: [http://localhost:3000/api](http://localhost:3000/api)

---

## 🧾 Mock Checkout Example

After submitting checkout details, a modal displays:

```json
{
  "total": 2499,
  "timestamp": "2025-11-08T19:30:00Z",
  "items": [
    { "name": "Vibe Adjustable Cap", "qty": 1, "subtotal": 2499 }
  ]
}
```

---

## 📸 Screenshots

*Add a few screenshots here (Products Page, Cart View, Checkout Modal).*

---

## 🎥 Demo Video

📺 [Watch on YouTube (Unlisted)](https://youtu.be/your-demo-link)

---

## 🧠 Author

**Nikunj Chauhan**
B.Tech (CSE), NIT Agartala
GitHub: [@Nkca122](https://github.com/Nkca122)
