// Mock Canvas student data for demo
export interface CanvasStudent {
  id: string;
  name: string;
  email: string;
  gpa: number;
  sat: number;
  gradedClasses: GradedClass[];
  tier: "excellent" | "average" | "struggling";
}

export interface GradedClass {
  name: string;
  grade: string;
  difficulty: "AP/Honors" | "Standard" | "Elective";
}

export const MOCK_CANVAS_STUDENTS: CanvasStudent[] = [
  {
    id: "student_1",
    name: "Alex Chen",
    email: "alex.chen@school.edu",
    gpa: 3.95,
    sat: 1520,
    tier: "excellent",
    gradedClasses: [
      { name: "AP Calculus BC", grade: "A+", difficulty: "AP/Honors" },
      { name: "AP Physics C", grade: "A", difficulty: "AP/Honors" },
      { name: "AP Computer Science", grade: "A+", difficulty: "AP/Honors" },
      { name: "AP English Literature", grade: "A", difficulty: "AP/Honors" },
      { name: "AP US History", grade: "A-", difficulty: "AP/Honors" },
      { name: "Honors Chemistry", grade: "A+", difficulty: "AP/Honors" },
      { name: "Spanish 4 Honors", grade: "A", difficulty: "AP/Honors" },
      { name: "Economics", grade: "A", difficulty: "Standard" },
    ],
  },
  {
    id: "student_2",
    name: "Jordan Martinez",
    email: "jordan.martinez@school.edu",
    gpa: 3.52,
    sat: 1280,
    tier: "average",
    gradedClasses: [
      { name: "Calculus", grade: "B+", difficulty: "Standard" },
      { name: "Physics", grade: "B", difficulty: "Standard" },
      { name: "Computer Science", grade: "A-", difficulty: "Standard" },
      { name: "English Literature", grade: "B+", difficulty: "Standard" },
      { name: "US History", grade: "B", difficulty: "Standard" },
      { name: "Chemistry", grade: "B-", difficulty: "Standard" },
      { name: "Spanish 3", grade: "B+", difficulty: "Standard" },
      { name: "Psychology", grade: "A", difficulty: "Elective" },
    ],
  },
  {
    id: "student_3",
    name: "Sam Johnson",
    email: "sam.johnson@school.edu",
    gpa: 2.78,
    sat: 980,
    tier: "struggling",
    gradedClasses: [
      { name: "Algebra 2", grade: "C+", difficulty: "Standard" },
      { name: "Physics", grade: "C", difficulty: "Standard" },
      { name: "Biology", grade: "C+", difficulty: "Standard" },
      { name: "English Composition", grade: "C-", difficulty: "Standard" },
      { name: "World History", grade: "D+", difficulty: "Standard" },
      { name: "Chemistry", grade: "D", difficulty: "Standard" },
      { name: "Spanish 2", grade: "C", difficulty: "Standard" },
      { name: "Art Elective", grade: "B", difficulty: "Elective" },
    ],
  },
];

export function getCanvasStudent(studentId: string): CanvasStudent | undefined {
  return MOCK_CANVAS_STUDENTS.find((s) => s.id === studentId);
}
