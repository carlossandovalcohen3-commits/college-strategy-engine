# Deployment Setup Guide

## Environment Variables

This project uses Vite environment variables for authentication credentials. **Never commit sensitive credentials to GitHub.**

### Local Development (.env.local)

1. Create a `.env.local` file in the project root (this is already in .gitignore):
```
VITE_AUTH_USERNAME=your_username
VITE_AUTH_PASSWORD=your_password
```

2. The `.env.local` file is **NOT committed** to GitHub. It only exists locally.

### Production (Render)

1. In your Render dashboard, go to your service settings
2. Add Environment Variables:
   - `VITE_AUTH_USERNAME` = your actual username
   - `VITE_AUTH_PASSWORD` = your actual password
3. During build, Vite will automatically inject these into the client build
4. Your credentials are **never exposed** in the source code

## Pushing to GitHub

Before pushing, verify:
```bash
# Make sure .env.local is NOT tracked
git status

# Should NOT show .env.local
```

The `.gitignore` already contains `*.local` so `.env.local` will be excluded automatically.

## Building for Render

1. Render detects the build command from your `package.json`
2. Environment variables are automatically available during build
3. Run locally first to verify:
```bash
npm run build
```

## Key Files

- `.env.local` - Local development credentials (NOT committed, in .gitignore)
- `.env.example` - Template showing what variables are needed (safe to commit)
- `src/routes/index.tsx` - Uses `import.meta.env.VITE_AUTH_USERNAME/PASSWORD`

## Security Notes

✅ Credentials are **never hardcoded** in source files
✅ `.env.local` is **automatically ignored** by git
✅ Render environment variables are **managed in the dashboard**
✅ Built site has credentials injected at build time
✅ No secrets in GitHub repository

Ready to push! 🚀
