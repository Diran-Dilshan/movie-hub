# 🎬 MovieWebPro

A modern, full-stack movie streaming & download platform built with React + Vite, Node.js/Express, and MongoDB.

## 🎨 Color Palette
| Color | Hex |
|-------|-----|
| Coral Red (Primary) | `#FF3C4E` |
| Rose Pink (Secondary) | `#C2375A` |
| Deep Purple (Accent) | `#6B2D5E` |
| Dark Navy (Background) | `#141528` |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Install Dependencies
```bash
cd frontend && npm install
cd ../backend && npm install
```

### 2. Configure Environment
Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/moviehub
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

### 3. Seed the Database
```bash
cd backend && npm run seed
```
This creates 20 movies and 2 test users:
- **Admin**: `admin@moviehub.com` / `admin123`
- **User**: `user@moviehub.com` / `user123`

### 4. Start Development Servers

**Backend** (port 5000):
```bash
cd backend && npm run dev
```

**Frontend** (port 5173):
```bash
cd frontend && npm run dev
```

Open http://localhost:5173

---

## 📁 Project Structure

```
movie-hub/
├── frontend/                 # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/       # Navbar, Footer, MovieCard, HeroSlider, VideoPlayer
│   │   ├── pages/            # Home, Library, Detail, Watch, Auth, Profile, Admin
│   │   ├── context/          # AuthContext (JWT + Watchlist)
│   │   └── services/         # Axios API layer
│   └── vite.config.js
└── backend/                  # Node.js + Express + MongoDB
    ├── src/
    │   ├── models/           # User, Movie (Mongoose)
    │   ├── controllers/      # auth, movie, user
    │   ├── routes/           # /api/auth, /api/movies, /api/users
    │   ├── middleware/        # JWT protect + role guard
    │   └── seed.js           # 20 demo movies + test users
    └── .env
```

---

## ✨ Features

### 🎬 Movie Library
- Browse, search, filter by genre, sort (newest/popular/rating)
- Pagination, 20+ seeded movies with TMDB posters
- Movie detail page with cast, reviews, download options

### ▶️ Streaming
- **HLS.js** adaptive bitrate streaming
- Full-screen watch page with movie info
- Video player with poster, controls, and title overlay

### ⬇️ Downloads
- Multiple format options (MP4 HD, MP4 SD)
- DRM-free download links on detail & watch pages

### 👤 Authentication
- JWT-based register / login / forgot-password
- Role-based access: **admin** vs **user**
- Profile page with watchlist and notifications

### 📊 Admin Dashboard
- Analytics: views, downloads, genre distribution (Recharts)
- Movie CRUD (add/edit/delete with modal form)
- User management table

### 🎨 UI/UX
- Dark navy + coral red palette
- Glassmorphism navbar
- Framer Motion page & card animations
- Skeleton loaders
- React Hot Toast notifications
- Fully mobile-responsive

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Routing | React Router v6 |
| Animation | Framer Motion |
| Video | hls.js |
| Charts | Recharts |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| API | Axios |
