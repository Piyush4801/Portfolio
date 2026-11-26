# Developer Portfolio — MERN Stack

A production-ready personal developer portfolio and private Content Management System (CMS) built with React, Vite, Tailwind CSS, Framer Motion, Node.js, Express, and MongoDB.

## Architecture & Tech Stack

**Frontend (`client/`)**
- React 18 (ES6+ JavaScript, Vite)
- Tailwind CSS with custom dark (`#09090B`) & light mode design tokens
- Framer Motion (scroll reveals, layout animations, `prefers-reduced-motion` support)
- React Router DOM (route-based code splitting with `React.lazy` & `Suspense`)
- Axios & Lucide React

**Backend (`server/`)**
- Node.js & Express.js REST API
- MongoDB & Mongoose ODM (compatible with local MongoDB & MongoDB Atlas)
- JWT authentication (`httpOnly` cookies + `Authorization: Bearer` support) & `bcryptjs` hashing
- Security: Helmet, strict CORS, `express-rate-limit`, `express-validator`, and recursive NoSQL operator sanitization
- GitHub API proxy service with 15-minute in-memory caching and graceful rate-limit fallback

---

## Project Structure

```text
portfolio/
  client/
    public/             # Favicon, robots.txt, sitemap.xml, SVG project previews
    src/
      assets/
      components/       # Navbar, Footer, TechIcon, DeveloperConsoleVisual, admin/*
      context/          # ThemeContext, AuthContext, PortfolioContext
      hooks/            # useDocumentMeta, useActiveSection
      layouts/          # MainLayout
      pages/            # HomePage, ProjectDetailPage, AdminLoginPage, AdminDashboardPage
      sections/         # Hero, About, Skills, Projects, OpenSource, Experience, Contact
      services/         # Axios API client
      utils/
  server/
    config/             # Environment loader & MongoDB connection
    controllers/        # Public, Auth, and Admin controllers
    middleware/         # JWT auth, rate limiters, validation, centralized error handler
    models/             # 10 Mongoose schemas
    routes/             # Express route definitions
    scripts/            # seed.js & createAdmin.js
    services/           # CRUD factory & GitHub API integration
    utils/              # AppError, asyncHandler, JWT helpers, NoSQL sanitizer
```

---

## Installation & Local Setup

### 1. Prerequisites
- Node.js `v18+` (tested on `v20.20.2`)
- MongoDB running locally on `127.0.0.1:27017` or a MongoDB Atlas connection URI

### 2. Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Configure Environment Variables

Copy the example files and fill in your values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

#### `server/.env`
| Variable | Description | Example / Default |
|---|---|---|
| `NODE_ENV` | Runtime environment | `development` |
| `PORT` | Express server port (`5001` avoids macOS AirPlay on `5000`) | `5001` |
| `MONGODB_URI` | Local MongoDB or Atlas SRV URI | `mongodb://127.0.0.1:27017/developer_portfolio` |
| `JWT_SECRET` | Strong random secret (min 32+ chars) | *(generate random string)* |
| `JWT_EXPIRES_IN` | Token expiration duration | `7d` |
| `COOKIE_NAME` | Auth cookie name | `portfolio_admin_token` |
| `CLIENT_URL` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |
| `GITHUB_USERNAME` | Optional GitHub username for live Open Source sync | `octocat` |
| `GITHUB_TOKEN` | Optional GitHub PAT (server-side only, increases rate limit) | *(optional)* |
| `ADMIN_NAME` | Admin display name for seed/init | `Portfolio Owner` |
| `ADMIN_EMAIL` | Admin login email for seed/init | `admin@example.com` |
| `ADMIN_PASSWORD` | Admin password (min 10 characters) | *(set strong password)* |

#### `client/.env`
| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | API base URL (`/api` uses Vite proxy in dev) | `/api` |

---

## Admin Account & Database Seeding

1. **Seed sample portfolio data & initial admin** (reads `ADMIN_EMAIL` & `ADMIN_PASSWORD` from `server/.env`):
   ```bash
   cd server
   npm run seed
   ```

2. **Create or rotate admin credentials independently**:
   ```bash
   cd server
   npm run create-admin
   ```

> Public admin registration is intentionally disabled. Only accounts provisioned via `create-admin` or `seed` can sign in at `/admin/login`.

---

## Running Locally

Start both servers in separate terminals:

```bash
# Terminal 1 — Backend API (http://127.0.0.1:5001)
cd server
npm run dev

# Terminal 2 — Frontend Dev Server (http://localhost:5173)
cd client
npm run dev
```

Visit:
- Portfolio: `http://localhost:5173`
- Admin Dashboard: `http://localhost:5173/admin`

### Production Build Check

```bash
cd client
npm run build
```

---

## Deployment Guide

### 1. MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and configure network access.
3. Copy the SRV connection string into `MONGODB_URI`.

### 2. Backend (Render or Railway)
1. Deploy the `server/` directory as a Node.js web service.
2. Build command: `npm install`
3. Start command: `npm start`
4. Set all environment variables from `server/.env.example`, with `NODE_ENV=production`, a strong `JWT_SECRET`, and `CLIENT_URL=https://your-domain.vercel.app`.
5. Run `npm run seed` or `npm run create-admin` once against your Atlas URI.

### 3. Frontend (Vercel)
1. Import the `client/` directory as a Vite project on Vercel.
2. Build command: `npm run build`, Output directory: `dist`.
3. Set `VITE_API_URL=https://your-backend-service.onrender.com/api`.
4. `client/vercel.json` is preconfigured with SPA rewrites so `/projects/:slug` and `/admin` routes work on refresh.

---

## API Documentation

### Public Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | API & MongoDB connection health check |
| `GET` | `/api/profile` | Developer profile, bio, resume URL, stats |
| `GET` | `/api/projects` | List projects (`?category=`, `?featured=true`, `?search=`) |
| `GET` | `/api/projects/:slug` | Single project case study by slug |
| `GET` | `/api/skills` | Categorized technical skills (`?category=`) |
| `GET` | `/api/experience` | Work, internship, hackathon & achievement entries |
| `GET` | `/api/education` | Education history |
| `GET` | `/api/contributions` | Curated contributions + cached GitHub summary |
| `GET` | `/api/certifications` | Technical certifications |
| `GET` | `/api/settings` | SEO metadata, social URLs, feature flags |
| `POST` | `/api/contact` | Submit contact message (validated & rate-limited) |

### Authentication Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate admin & set HttpOnly JWT cookie |
| `POST` | `/api/auth/logout` | Clear auth cookie |
| `GET` | `/api/auth/me` | Return authenticated admin profile |

### Protected Admin Endpoints (`/api/admin/*`)
Requires valid JWT cookie or `Authorization: Bearer <token>`:
- `GET /api/admin/overview` — Dashboard counts & recent inbox messages
- `PUT /api/admin/profile` — Update profile, resume link, availability & stats
- `PUT /api/admin/settings` — Update site SEO, GitHub username & social links
- `GET /api/admin/messages`, `PATCH /api/admin/messages/:id`, `DELETE /api/admin/messages/:id`
- Full `GET`, `POST`, `PUT /:id`, `DELETE /:id` for:
  - `/api/admin/projects`
  - `/api/admin/skills`
  - `/api/admin/experience`
  - `/api/admin/education`
  - `/api/admin/contributions`
  - `/api/admin/certifications`
