# Event Booking System - Setup Guide

A modern event booking application built with React, Node.js, Express, and PostgreSQL.

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 12+
- npm or yarn

## 🚀 Quick Start

### 1. Clone & Install Dependencies

```bash
# Install root dependencies (if using monorepo)
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

### 2. Setup Environment Variables

Copy environment example files and fill in your values:

```bash
# Root level
cp .env.example .env

# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

**Important:** Edit each `.env` file and replace placeholder values:
- `DATABASE_URL` — your PostgreSQL connection string
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` — from Google Cloud Console (optional)
- `SESSION_SECRET`, `JWT_SECRET` — random strings for production

### 3. Database Setup

```bash
cd backend

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed sample data
npx prisma db seed
```

### 4. Start Development Servers

```bash
# Terminal 1: Backend (from /backend)
npm run dev
# Runs on http://localhost:3000

# Terminal 2: Frontend (from /frontend)
npm run dev
# Runs on http://localhost:5173
```

## 📁 Project Structure

```
event-booking/
├── .env.example              # Root environment template
├── .gitignore               # Git ignore rules
├── backend/
│   ├── src/
│   │   ├── app.js          # Express app setup
│   │   ├── server.js       # Server entry point
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route handlers
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   ├── migrations/     # Migration files
│   │   └── seed.js         # Seed script
│   ├── .env.example        # Backend environment template
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API service layer
    │   ├── App.jsx        # Main component
    │   └── App.css        # Styles
    ├── .env.example       # Frontend environment template
    └── package.json
```

## 🔧 API Endpoints

### Events
- `GET /events` — List all events
- `GET /events/:id` — Get event details
- `POST /events` — Create event (admin)
- `PUT /events/:id` — Update event
- `DELETE /events/:id` — Delete event

### Users
- `POST /users/register` — Register new user
- `GET /users` — List users (admin)

### Authentication
- `POST /auth/login` — Login user
- `GET /auth/me` — Get current user

### Bookings
- `POST /bookings` — Book an event
- `GET /bookings` — List user's bookings
- `DELETE /bookings/:id` — Cancel booking

### Feature Flags
- `GET /feature-flags` — Get enabled feature flags

## 🔐 Environment Variables Reference

### Backend (.env)
```
DATABASE_URL          # PostgreSQL connection string
FEATURE_CLAUDE_HAIKU_4_5  # Enable Claude Haiku 4.5 feature
GOOGLE_CLIENT_ID      # Google OAuth client ID
GOOGLE_CLIENT_SECRET  # Google OAuth client secret
SESSION_SECRET        # Session encryption secret
JWT_SECRET           # JWT signing secret
PORT                 # Server port (default: 3000)
NODE_ENV             # Environment (development/production)
```

### Frontend (.env)
```
VITE_API_URL         # Backend API URL
VITE_ENV             # Environment
VITE_DEBUG           # Enable debug logging
```

## 📝 Features

- ✅ User registration & login
- ✅ Browse and view events
- ✅ Book events
- ✅ Feature flags management
- ✅ Google OAuth (optional)
- ✅ Responsive UI
- ✅ Error handling
- ✅ Token-based authentication

## 🚢 Production Deployment

### Backend
```bash
cd backend
npm install --production
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Deploy dist/ folder to static hosting (Vercel, Netlify, S3, etc.)
```

### Environment Setup
1. Set all env vars in deployment platform
2. Ensure DATABASE_URL points to production DB
3. Use strong SECRET values
4. Set NODE_ENV=production

## 🐛 Troubleshooting

### Backend won't start
- Check DATABASE_URL is valid
- Ensure PostgreSQL is running
- Run `npx prisma migrate dev` to apply migrations

### Frontend shows errors
- Verify VITE_API_URL matches backend URL
- Check browser console for network errors
- Ensure backend is running and accessible

### API calls failing
- Check CORS is enabled in backend
- Verify frontend API_URL setting
- Check network tab in DevTools

## 📚 Tech Stack

- **Frontend:** React 18, Vite, Axios, React Router
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** JWT, Sessions
- **Styling:** CSS3, Responsive Design

## 📄 License

ISC

## 👨‍💻 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

For questions or issues, open an issue on GitHub or contact the team.
