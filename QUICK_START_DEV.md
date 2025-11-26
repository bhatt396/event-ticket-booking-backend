# Quick Start for Developers

## First Time Setup (5 minutes)

### 1. Copy environment templates
```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Get credentials from your team lead
You need these values (from team lead or your notes):
- `DATABASE_URL` — PostgreSQL connection string
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` (optional for OAuth)
- Generate random secrets for `SESSION_SECRET` and `JWT_SECRET`

### 3. Add credentials to .env files
```bash
# Edit these files and fill in the values:
nano .env           # Root env (optional, for reference)
nano backend/.env   # Backend secrets (REQUIRED)
nano frontend/.env  # Frontend API URL (REQUIRED)
```

**Minimum required values in `backend/.env`:**
```
DATABASE_URL=postgresql://user:password@localhost:5432/eventdb?schema=public
SESSION_SECRET=your_random_secret_here_min_32_chars
JWT_SECRET=another_random_secret_here_min_32_chars
PORT=3000
FEATURE_CLAUDE_HAIKU_4_5=true
```

**Minimum required values in `frontend/.env`:**
```
VITE_API_URL=http://localhost:3000
VITE_ENV=development
```

### 4. Install dependencies
```bash
# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
```

### 5. Run migrations
```bash
cd backend
npx prisma migrate dev
cd ..
```

### 6. Start development servers
**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Should show: Server running on port 3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Should show: http://localhost:5173
```

### 7. Open in browser
Visit: `http://localhost:5173`

---

## Daily Development

### Starting servers
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

### Making database changes
1. Edit `backend/prisma/schema.prisma`
2. Run: `cd backend && npx prisma migrate dev --name describe_change`
3. Changes apply automatically

### Testing API endpoints
```bash
# Get all events
curl http://localhost:3000/events

# Check feature flags
curl http://localhost:3000/feature-flags

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Viewing database
```bash
cd backend
npx prisma studio
# Opens visual database explorer at http://localhost:5555
```

---

## Common Issues

### "Cannot find module" errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### "DATABASE_URL not found"
- Check `backend/.env` exists
- Check it has `DATABASE_URL=...` line
- Make sure PostgreSQL is running: `psql -U postgres -h localhost`

### "EADDRINUSE" (port already in use)
```bash
# Find what's using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>
```

### Frontend shows "Cannot reach backend"
- Verify `VITE_API_URL` in `frontend/.env` is `http://localhost:3000`
- Check backend is running (should see logs in Terminal 1)
- Check network tab in browser DevTools

---

## Before Committing Code

```bash
# 1. Check what you're about to commit
git status

# ⚠️ STOP if you see:
# - .env
# - .env.local
# - .env.*.local
# These should NEVER be committed!

# 2. Stage only your code changes
git add frontend/src/
git add backend/src/
git add prisma/schema.prisma  # if you changed schema

# 3. Verify .env files are NOT staged
git diff --cached | grep -i "database_url"
# Should show nothing (no secrets in diff)

# 4. Commit
git commit -m "Your message"

# 5. Push
git push origin your-branch
```

---

## Environment Variables Reference

| Variable | Where | Required | Example |
|----------|-------|----------|---------|
| `DATABASE_URL` | `backend/.env` | ✅ Yes | `postgresql://user:pass@localhost:5432/eventdb` |
| `PORT` | `backend/.env` | ✅ Yes | `3000` |
| `SESSION_SECRET` | `backend/.env` | ✅ Yes | `abc123def456...` (min 32 chars) |
| `JWT_SECRET` | `backend/.env` | ✅ Yes | `xyz789uvw012...` (min 32 chars) |
| `FEATURE_CLAUDE_HAIKU_4_5` | `backend/.env` | ❌ No | `true` or `false` |
| `GOOGLE_CLIENT_ID` | `backend/.env` | ❌ No | OAuth ID (if using Google login) |
| `GOOGLE_CLIENT_SECRET` | `backend/.env` | ❌ No | OAuth secret (if using Google login) |
| `VITE_API_URL` | `frontend/.env` | ✅ Yes | `http://localhost:3000` |
| `VITE_ENV` | `frontend/.env` | ❌ No | `development` or `production` |

---

## Need Help?

1. Check `README.md` for complete setup guide
2. Check `GITIGNORE_RULES.md` for what shouldn't be in git
3. Check `FILES_REFERENCE.md` for file organization
4. Ask on Slack #dev channel

**Remember:** Never share `.env` files via email, chat, or git!
