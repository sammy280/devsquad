# DevSquad Portfolio — Full Stack

A professional portfolio website for the DevSquad team built with **React + Node.js + PostgreSQL**.

---

## 📁 Project Structure

```
devsquad/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── api/         # Axios API client
│       ├── components/  # Navbar, Footer
│       ├── hooks/       # useFetch
│       └── pages/       # Home, Projects, Contact
└── server/          # Node.js + Express backend
    ├── routes/          # team, services, projects, testimonials, contact
    ├── db.js            # PostgreSQL pool
    ├── index.js         # Entry point
    └── schema.sql       # DB schema + seed data
```

---

## ⚡ Quick Start

### 1. Database Setup (PostgreSQL)

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE devsquad;"

# Run the schema + seed data
psql -U postgres -d devsquad -f server/schema.sql
```

### 2. Backend Setup

```bash
cd server

# Copy and fill in your env vars
cp .env.example .env
# Edit .env: set DB_PASSWORD to your PostgreSQL password

# Install dependencies
npm install

# Start the server (development)
npx nodemon index.js

# OR start in production
node index.js
```

Server runs at: **http://localhost:5000**

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Endpoint                     | Description                  |
|--------|------------------------------|------------------------------|
| GET    | `/api/health`                | Health check                 |
| GET    | `/api/team`                  | All team members + skills    |
| GET    | `/api/team/:id`              | Single team member           |
| GET    | `/api/services`              | All services                 |
| GET    | `/api/projects`              | All projects                 |
| GET    | `/api/projects?featured=true`| Featured projects only       |
| GET    | `/api/projects?category=EdTech` | Filter by category        |
| GET    | `/api/testimonials`          | All testimonials             |
| POST   | `/api/contact`               | Submit contact form          |
| GET    | `/api/contact`               | List all submissions (admin) |
| PATCH  | `/api/contact/:id/status`    | Update submission status     |

---

## 🏗️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18, Vite, React Router v6   |
| Styling    | CSS Modules, Google Fonts         |
| HTTP       | Axios                             |
| Backend    | Node.js, Express                  |
| Database   | PostgreSQL (via `pg` driver)      |
| Validation | express-validator                 |
| Icons      | lucide-react                      |

---

## 🚀 Production Deployment

**Backend:** Deploy to Railway, Render, or a VPS. Set environment variables in your hosting dashboard.

**Frontend:** Build and deploy to Vercel or Netlify:
```bash
cd client
npm run build
# Upload /dist folder to your host
```

Set `VITE_API_URL` in your frontend environment to point to your deployed backend URL.

---

## ✏️ Customisation Checklist

- [ ] Update names, bios, emails in `server/schema.sql`
- [ ] Replace placeholder phone/email in `Contact.jsx`
- [ ] Add real project thumbnails (update `thumb` in Projects page)
- [ ] Add your real GitHub/LinkedIn URLs in the seed data
- [ ] Set up SMTP in `.env` for contact form email notifications
