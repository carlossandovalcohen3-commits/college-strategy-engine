# Canvas Integration - Mock Demo

## Overview

This demo includes a **mock Canvas LMS integration** that simulates loading real student data from Canvas. Users can select one of 3 pre-populated student profiles to see how the app works with real grade data.

## How It Works

### 1. Landing Page - "Connect to Canvas" Button
On the main landing page (`/`), users see three options:
- **Start your match** - Manual profile entry
- **🔗 Connect to Canvas** - Load mock student data (NEW)
- **Browse schools** - View school database

### 2. Canvas Student Selector
When users click "Connect to Canvas", they see 3 mock student profiles:

#### Student 1: Alex Chen (Excellent)
- **GPA:** 3.95
- **SAT:** 1520
- **Profile:** Takes multiple AP/Honors classes, strong in STEM
- **Classes:** AP Calculus BC (A+), AP Physics C (A), AP CS (A+), AP English (A), etc.

#### Student 2: Jordan Martinez (Average)
- **GPA:** 3.52
- **SAT:** 1280
- **Profile:** Solid student with good foundation
- **Classes:** Calculus (B+), Physics (B), CS (A-), Psychology (A), etc.

#### Student 3: Sam Johnson (Struggling)
- **GPA:** 2.78
- **SAT:** 980
- **Profile:** Needs guidance for college prep
- **Classes:** Algebra 2 (C+), Physics (C), Biology (C+), etc.

### 3. Auto-Fill Profile
When a student is selected:
1. Student's **name** is pre-filled
2. Student's **GPA** is pre-filled
3. Student's **SAT score** is pre-filled
4. **Canvas data notification** displays showing what was loaded

### 4. Completing the Profile
After Canvas data loads, users still need to select:
- **Interests** (Tech, Business, Pre-Med, etc.)
- **Preferred regions** (California, Northeast, Midwest, etc.)
- **Campus setting** (Urban, Suburban, Rural)
- **Climate** (Warm, Mild, Snow)
- **Size** (Small, Medium, Large)
- **What you want to study** (Major - free text)
- **Max annual cost** (optional filter)

Then they calculate matches to see recommended schools.

## File Structure

```
src/lib/
  └─ mock-canvas.ts          # 3 mock student profiles with grades
src/routes/
  ├─ index.tsx               # Landing page with Canvas selector
  └─ app.tsx                 # Profile builder with Canvas data display
```

## Mock Canvas Data

Located in `src/lib/mock-canvas.ts`:

```typescript
export interface CanvasStudent {
  id: string;
  name: string;
  email: string;
  gpa: number;
  sat: number;
  gradedClasses: GradedClass[];  // Detailed course list
  tier: "excellent" | "average" | "struggling";
}
```

Each student has:
- Personal info (name, email)
- Academic metrics (GPA, SAT)
- Full course history with grades and difficulty levels
- Tier classification for quick reference

## Future Real Integration

To connect to real Canvas:

1. **API Setup**: Use Canvas OAuth2
2. **Canvas API Endpoint**: `GET /api/v1/users/self/profile`
3. **Grades Endpoint**: `GET /api/v1/courses/{course_id}/enrollments`
4. **Environment Variable**: `VITE_CANVAS_API_TOKEN`

Replace mock data in `mock-canvas.ts` with actual API calls, example:

```typescript
export async function getRealCanvasStudent(accessToken: string) {
  const response = await fetch('https://your-canvas-instance.instructure.com/api/v1/users/self/profile', {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  return response.json();
}
```

## Current Limitations (Mock)

- Only 3 hardcoded students
- No real LMS connection
- Grades are static
- No user authentication to Canvas

## Benefits

✅ Demonstrates real-world workflow
✅ Shows how academic data enriches matching
✅ Allows testing with different student profiles
✅ Foundation for real Canvas integration
✅ Helps explain admission strategy with grades visible

## Testing

1. Login with credentials
2. Click "Connect to Canvas"
3. Select any student
4. See pre-filled name/GPA/SAT
5. Complete profile with interests & preferences
6. Calculate matches
7. Compare results across different student profiles

Each student's recommendations should differ based on their academic level!
