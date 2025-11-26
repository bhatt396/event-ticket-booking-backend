# IMPORTANT: Files that should NEVER be committed to version control
# These files contain sensitive information like passwords, API keys, and secrets

## Environment Files (SECRETS - DO NOT COMMIT)
.env                    # Main environment file
.env.local             # Local overrides
.env.*.local           # Environment-specific overrides
.env.production.local  # Production secrets locally

## Dependencies
node_modules/          # NPM packages (generated, too large)
package-lock.json      # Lock files (optional - some teams commit these)
yarn.lock              # Yarn lock file

## Build & Generated Files
dist/                  # Frontend build output
build/                 # Build output
coverage/              # Test coverage reports
.next/                 # Next.js cache (if using)

## IDE & OS Files
.vscode/               # VS Code settings
.idea/                 # IntelliJ/WebStorm settings
.DS_Store              # macOS system file
Thumbs.db              # Windows thumbnail cache
*.swp                  # Vim swap files
*.swo                  # Vim backup files

## Logging
logs/                  # Application logs
*.log                  # Log files
npm-debug.log*
yarn-debug.log*

## Database & Cache
.prisma/               # Prisma engine cache
.cache/                # Cache files
*.db                   # SQLite databases
*.sqlite               # SQLite databases

## OS Specific
.env.*.sw*             # Vim swap files
*~                     # Temporary files

## Notes
# IF you need to add per-developer configs:
# 1. Create a template: myconfig.example.json
# 2. Add myconfig.json to .gitignore
# 3. Document in README.md what to configure
