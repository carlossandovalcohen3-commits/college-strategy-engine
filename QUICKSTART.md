# 🚀 Quick Start Guide

## What You Have

A **college admissions strategy engine** with:
- 20 universities in database
- Smart matching algorithm
- Mock Canvas LMS integration (3 test students)
- Personalized roadmaps for each school
- Financial transparency
- Virtual tour links
- Production-ready deployment

## Getting Started Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# In another terminal, build
npm run build
```

## Test the App

1. **Login** (use credentials from `.env.local`)
2. **Two Options:**
   - **Manual:** Click "Start your match" → Fill in your info manually
   - **Canvas:** Click "Connect to Canvas" → Pick a student → Auto-filled!

3. **Pick Your Canvas Student:**
   - Alex (3.95 GPA, 1520 SAT) - Excellent
   - Jordan (3.52 GPA, 1280 SAT) - Average  
   - Sam (2.78 GPA, 980 SAT) - Struggling

4. **Complete Profile:**
   - Select interests (Tech, Business, Pre-Med, etc.)
   - Pick region preferences
   - Choose campus vibe (Urban/Suburban, size, climate)
   - What major? (free text)
   - Max cost? (optional filter)

5. **Calculate Matches** → See ranked schools → Click on each to see strategy

## Project Files

- **Landing page:** `src/routes/index.tsx`
- **Profile builder:** `src/routes/app.tsx`
- **Mock Canvas:** `src/lib/mock-canvas.ts`
- **University database:** `src/lib/universities.ts`
- **Matching algorithm:** `src/lib/engine.ts`

## Deploy to Render

1. Push to GitHub (credentials are safe, in `.env.local` which is gitignored)
2. Connect repo to Render
3. Add environment variables in Render dashboard:
   - `VITE_AUTH_USERNAME`
   - `VITE_AUTH_PASSWORD`
4. Done! 🎉

## Environment Setup

```bash
# Copy and fill in .env.local (already exists with demo credentials)
cp .env.example .env.local
# Edit .env.local with your actual credentials
```

## Key Files to Know

| File | Purpose |
|------|---------|
| `.env.local` | Your secret credentials (NOT committed) |
| `.env.example` | Template (safe to commit) |
| `src/lib/mock-canvas.ts` | 3 test student profiles |
| `src/lib/universities.ts` | 20 schools database |
| `src/lib/engine.ts` | Matching algorithm |
| `CANVAS_INTEGRATION.md` | How Canvas mock works |
| `PROJECT_SUMMARY.md` | Full feature overview |

## Testing Different Profiles

Try each Canvas student to see how recommendations change:

```
Alex (Excellent)   → Top tier schools
Jordan (Average)   → Mid-tier schools  
Sam (Struggling)   → Supportive schools
```

Notice how the algorithm adjusts based on their academic profile!

## What's Next?

The app is **production ready** right now. Future enhancements:
- Real Canvas API integration
- Expand to 100+ schools
- PDF report export
- Mobile app version
- Analytics dashboard

---

**Questions?** Check the other docs:
- `DEPLOYMENT_SETUP.md` - Deploy guide
- `CANVAS_INTEGRATION.md` - Canvas details
- `CANVAS_GRADES.md` - Mock data reference
- `PROJECT_SUMMARY.md` - Full feature list

**Ready to ship!** 🚀
