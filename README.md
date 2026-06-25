# QuickBites — Zomato Clone (MERN + Unique Features)

## Stack
React + Vite + Tailwind + React Router + Context API | Node + Express + MongoDB + Mongoose | JWT (httpOnly cookie) + bcrypt + Role-Based Access Control

---

## Prerequisites

- **Node.js** v18 or higher — check with `node -v`. Install from https://nodejs.org if missing.
- **MongoDB** — either:
  - **Local install**: https://www.mongodb.com/try/download/community, then run it as a service or via `mongod`.
  - **MongoDB Atlas (cloud, no install)**: create a free cluster at https://www.mongodb.com/atlas, get a connection string like `mongodb+srv://user:pass@cluster.mongodb.net/zomato_clone`.

---

## Step-by-Step Setup

### 1. Unzip the project
Extract the project anywhere, e.g. `~/zomato-clone`. You should see `backend/` and `frontend/` folders.

### 2. Configure backend environment
Open `backend/.env`. Default (works with local MongoDB):
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/zomato_clone
JWT_SECRET=supersecret_jwt_key_change_me
JWT_EXPIRE=7d
COOKIE_EXPIRE_DAYS=7
CLIENT_URL=http://localhost:5173
```
If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. You can also change `JWT_SECRET` to any random string.

### 3. Install backend dependencies
```bash
cd zomato-clone/backend
npm install
```

### 4. Seed the database
```bash
npm run seed
```
This wipes and repopulates the DB with demo users, restaurants, menu items, reviews, and a sample order. On success you'll see login credentials printed in the terminal.

### 5. Start the backend server
```bash
npm run dev
```
You should see:
```
MongoDB connected: ...
Server running on port 5000
```
**Leave this terminal running.** Verify it's alive by visiting http://localhost:5000/api/health in a browser — it should return `{"success":true,"message":"API running"}`.

### 6. Install frontend dependencies (open a NEW terminal)
```bash
cd zomato-clone/frontend
npm install
```

### 7. Start the frontend dev server
```bash
npm run dev
```
You should see Vite print a local URL, typically:
```
Local:   http://localhost:5173/
```
The frontend proxies all `/api/*` requests to the backend on port 5000 (configured in `vite.config.js`), so both servers must be running at the same time.

### 8. Open the app
Go to **http://localhost:5173** in your browser (Chrome or Edge recommended for Voice Search support).

---

## Demo Logins (after seeding)

| Role | Email | Password |
|---|---|---|
| Admin | admin@zomato.com | admin123 |
| Owner | owner1@zomato.com | owner123 |
| Owner | owner2@zomato.com | owner123 |
| User | user1@zomato.com | user123 |
| User | user2@zomato.com | user123 |

---

## Running Both Servers Together (quick reference)

Terminal 1:
```bash
cd zomato-clone/backend && npm run dev
```
Terminal 2:
```bash
cd zomato-clone/frontend && npm run dev
```
Keep both terminals open while using the app.

---

## Feature Map

| Feature | Where to find it |
|---|---|
| Auth (register/login/logout/forgot/reset password) | `/login` `/register` `/forgot-password` |
| Restaurant search/filter/categories | `/restaurants` |
| Voice Search | mic icon on `/restaurants` (Web Speech API — Chrome/Edge only) |
| Cart → Checkout → Order Tracking | `/cart` → `/checkout` → `/orders/:id` |
| Reviews & Ratings | restaurant detail page |
| Food Health Score | badge shown on every menu item |
| AI Meal Recommender | `/recommend` — weather + budget + order history |
| Mood Based Food Selection | `/mood` — happy / study / gym / late night |
| Smart Group Ordering | `/group-order` — create/join via code, shared cart, host checkout |
| Owner Dashboard | `/owner/dashboard` — manage restaurants, menu, live order status |
| Admin Dashboard | `/admin/dashboard` — users, restaurants, analytics |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `MongoNetworkError` / connection refused on backend start | MongoDB isn't running locally, or your Atlas connection string / IP whitelist is wrong. |
| `EADDRINUSE` port 5000 or 5173 already in use | Change `PORT` in `backend/.env`, or stop whatever process is using that port. |
| Frontend loads but API calls fail (network errors) | Make sure the backend terminal is still running and shows "Server running on port 5000". |
| Voice search button does nothing / error toast | Use a Chromium-based browser; Firefox/Safari don't support the Web Speech API used here. |
| Login works but pages show "Not authenticated" | Cookies may be blocked — check browser privacy settings allow cookies for localhost, and that you didn't open the app in a private/incognito tab with strict cookie blocking. |
| Seed script errors out | Make sure MongoDB is reachable *before* running `npm run seed` — start MongoDB first, then seed. |

---

## Notes
- Forgot-password returns the reset URL directly in the API response since no email service is configured — clearly marked as demo-only in `authController.js`.
- All role checks (user/owner/admin) are enforced server-side via `protect` + `authorize` middleware. The frontend `ProtectedRoute` is UX-only convenience, not a security boundary.
- To re-seed at any time (resets all data), just re-run `npm run seed` in the backend folder.
