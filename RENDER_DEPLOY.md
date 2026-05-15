# Render Deployment Checklist

## Before pushing to GitHub:

- [x] `.env.local` is created with your credentials
- [x] `.gitignore` includes `*.local` (already done)
- [x] Build passes: `npm run build` ✓
- [x] No hardcoded credentials in source files

## After pushing to GitHub:

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set Build Command: `npm install && npm run build`
4. Set Start Command: `node dist/server/index.js`
5. Add Environment Variables in Render Dashboard:
   - `VITE_AUTH_USERNAME` = your username
   - `VITE_AUTH_PASSWORD` = your password

## On Render, the build process will:
- Install dependencies
- Read `VITE_AUTH_USERNAME` and `VITE_AUTH_PASSWORD` from environment
- Inject them into the built client during `npm run build`
- Deploy the final production build

## Your app will be protected:
✅ Credentials only live in Render's encrypted environment
✅ Credentials never appear in GitHub
✅ Login wall protects the entire demo
