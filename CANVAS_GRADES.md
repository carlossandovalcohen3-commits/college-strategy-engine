# Canvas Integration - Example Course Data

This file documents the mock Canvas course data available for each student.

## Alex Chen (Excellent Student - GPA 3.95, SAT 1520)

**Course Breakdown:**
| Course | Grade | Level |
|--------|-------|-------|
| AP Calculus BC | A+ | AP/Honors |
| AP Physics C | A | AP/Honors |
| AP Computer Science | A+ | AP/Honors |
| AP English Literature | A | AP/Honors |
| AP US History | A- | AP/Honors |
| Honors Chemistry | A+ | AP/Honors |
| Spanish 4 Honors | A | AP/Honors |
| Economics | A | Standard |

**Analysis:** Strong STEM focus with consistent excellence. Perfect for competitive tech/engineering schools.

---

## Jordan Martinez (Average Student - GPA 3.52, SAT 1280)

**Course Breakdown:**
| Course | Grade | Level |
|--------|-------|-------|
| Calculus | B+ | Standard |
| Physics | B | Standard |
| Computer Science | A- | Standard |
| English Literature | B+ | Standard |
| US History | B | Standard |
| Chemistry | B- | Standard |
| Spanish 3 | B+ | Standard |
| Psychology | A | Elective |

**Analysis:** Solid foundation with strengths in CS and humanities. Well-rounded profile for state schools and regional universities.

---

## Sam Johnson (Struggling Student - GPA 2.78, SAT 980)

**Course Breakdown:**
| Course | Grade | Level |
|--------|-------|-------|
| Algebra 2 | C+ | Standard |
| Physics | C | Standard |
| Biology | C+ | Standard |
| English Composition | C- | Standard |
| World History | D+ | Standard |
| Chemistry | D | Standard |
| Spanish 2 | C | Standard |
| Art Elective | B | Elective |

**Analysis:** Needs academic support; community college pathway or supportive school environment recommended. Strength in creative subjects (Art B).

---

## How Grades Are Used

When a student is selected from Canvas:

1. **GPA** - Direct match against university requirements
2. **SAT** - Compared to university median scores
3. **Course Pattern** - Informs academic strength assessment
4. **Grades Distribution** - Shows if student is consistent or erratic

## Extending to Real Canvas

To add real course data from Canvas LMS:

```typescript
interface RealCanvasGrade {
  courseName: string;
  courseCode: string;
  semester: string;
  grade: string;
  points: number;
}

// This would replace our mock data
async function fetchCanvasGrades(studentId: string) {
  const response = await fetch(
    `https://canvas.university.edu/api/v1/users/${studentId}/grades`
  );
  return response.json();
}
```

Currently using mock data in `/src/lib/mock-canvas.ts`.
