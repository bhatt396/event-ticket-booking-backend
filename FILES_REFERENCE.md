# Files & Configuration Reference

## ✅ SHOULD BE IN GIT (Tracked)

### Configuration Templates
- `.env.example` — Template for environment variables (no secrets)
- `.env.local.example` — Template for local overrides
- `backend/.env.example` — Backend env template
- `frontend/.env.example` — Frontend env template

### Source Code
- `backend/src/**` — All backend source files
- `frontend/src/**` — All frontend source files
- `prisma/schema.prisma` — Database schema
- `prisma/migrations/` — All migration files

### Configuration
- `package.json` & `package-lock.json` — Dependencies (most teams include this)
- `vite.config.js` — Build config
- `eslintrc.js` — Linting rules
- `tsconfig.json` — TypeScript config (if used)

### Documentation
- `README.md` — Setup and usage guide
- `CONTRIBUTING.md` — Contribution guidelines
- `.gitignore` — Git ignore rules

---

## ❌ SHOULD NOT BE IN GIT (Ignored)

### Environment & Secrets
```
.env                    # Main secrets (DATABASE_URL, API keys, etc)
.env.local             # Local developer overrides
.env.*.local           # Environment-specific secrets
.env.production.local  # Production secrets
```

### Dependencies & Build
```
node_modules/          # Generated from package.json
dist/                  # Frontend build output
build/                 # Build artifacts
.next/                 # Next.js cache
```

### IDE & Tools
```
.vscode/               # VS Code workspace settings
.idea/                 # IntelliJ IDE settings
*.swp, *.swo          # Vim temporary files
.DS_Store              # macOS system file
```

### Logs & Cache
```
logs/                  # Application logs
*.log                  # Log files
.cache/                # Cache files
.prisma/               # Prisma engine files
coverage/              # Test coverage reports
```

---

## 📋 Setup Checklist

When setting up a new environment:

### 1. Copy Environment Templates
```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2. Fill in Secrets
Edit each `.env` file:
- `DATABASE_URL` — PostgreSQL connection
- `GOOGLE_CLIENT_ID/SECRET` — OAuth (optional)
- `SESSION_SECRET` — Random string (min 32 chars)
- `JWT_SECRET` — Random string (min 32 chars)

### 3. Verify .gitignore
Run this to confirm `.env` files are ignored:
```bash
git status
# Should NOT show .env, .env.local, etc.
```

### 4. Never Commit Secrets
```bash
# This will FAIL (and should fail) if you try:
git add .env          # ❌ Rejected by .gitignore
git add backend/.env  # ❌ Rejected by .gitignore

# This is CORRECT:
git add .env.example        # ✅ Template with no secrets
git add backend/.env.example # ✅ Template with no secrets
```

---

## 🔐 Security Best Practices

1. **Keep .env files local**
   - Never commit to git
   - Never share them via email/chat
   - Use secure secret management in production

2. **Use strong secrets**
   - SESSION_SECRET: min 32 random characters
   - JWT_SECRET: min 32 random characters
   - Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

3. **Rotate secrets regularly**
   - Change secrets every 90 days
   - Immediately if compromised
   - Use different secrets per environment

4. **Use templates for team onboarding**
   - `.env.example` tells developers what vars are needed
   - Reduces mistakes during setup
   - Documents the configuration

---

## 📝 Example: How to Generate Secrets

```bash
# Generate a random secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Output: abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
```

Use this value for:
- `SESSION_SECRET` in backend/.env
- `JWT_SECRET` in backend/.env

---

## ✨ When Adding New Secrets

1. **Add to .env.example** (placeholder only):
   ```
   NEW_SECRET=your_secret_here
   ```

2. **Add to backend/.env** (actual value):
   ```
   NEW_SECRET=actual_random_secret_value_here
   ```

3. **Update README.md** with documentation

4. **Commit** only `.env.example` and `README.md`
